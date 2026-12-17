import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const PROFILE_PHOTO_BUCKET = "profile-photos";
const PROFILE_PHOTO_URL_TTL_SECONDS = 60 * 60;

export interface UserProfile {
  fullName: string;
  email: string;
  avatarUrl: string | null;
  avatarSrc: string | null;
}

const metadataText = (value: unknown) => (typeof value === "string" ? value : "");

const getAvatarSource = async (avatarUrl: string | null) => {
  if (!avatarUrl) return null;
  if (avatarUrl.startsWith("https://") || avatarUrl.startsWith("http://")) return avatarUrl;

  const { data, error } = await supabase.storage
    .from(PROFILE_PHOTO_BUCKET)
    .createSignedUrl(avatarUrl, PROFILE_PHOTO_URL_TTL_SECONDS);

  return error ? null : data.signedUrl;
};

export const getProfileInitials = (fullName: string, email: string) => {
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  if (words.length > 1) return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return email.slice(0, 1).toUpperCase() || "N";
};

export const useUserProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile>({
    fullName: "",
    email: "",
    avatarUrl: null,
    avatarSrc: null,
  });
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    if (!user) {
      setProfile({ fullName: "", email: "", avatarUrl: null, avatarSrc: null });
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data } = await supabase
      .from("profiles")
      .select("email, full_name, avatar_url")
      .eq("user_id", user.id)
      .maybeSingle();

    const metadata = user.user_metadata ?? {};
    const fullName =
      metadataText(metadata.full_name) ||
      metadataText(data?.full_name) ||
      metadataText(metadata.name);
    const avatarUrl =
      metadataText(metadata.avatar_url) ||
      metadataText(data?.avatar_url) ||
      metadataText(metadata.picture) ||
      null;

    setProfile({
      fullName,
      email: user.email ?? data?.email ?? "",
      avatarUrl,
      avatarSrc: await getAvatarSource(avatarUrl),
    });
    setLoading(false);
  }, [user]);

  useEffect(() => {
    void refreshProfile();
  }, [refreshProfile]);

  const saveProfile = async (fullName: string, photo?: File | null) => {
    if (!user) throw new Error("Please sign in again to update your profile.");

    const normalizedName = fullName.trim();
    if (!normalizedName) throw new Error("Enter your full name.");

    let nextAvatarUrl = profile.avatarUrl;
    let uploadedPath: string | null = null;

    if (photo) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(photo.type)) {
        throw new Error("Choose a JPG, PNG, or WebP image.");
      }
      if (photo.size > 5 * 1024 * 1024) {
        throw new Error("Choose an image smaller than 5 MB.");
      }

      const extension = photo.type === "image/png" ? "png" : photo.type === "image/webp" ? "webp" : "jpg";
      uploadedPath = `${user.id}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from(PROFILE_PHOTO_BUCKET)
        .upload(uploadedPath, photo, { contentType: photo.type, cacheControl: "3600" });

      if (uploadError) throw new Error(uploadError.message);
      nextAvatarUrl = uploadedPath;
    }

    const previousMetadata = user.user_metadata ?? {};
    const { error: authError } = await supabase.auth.updateUser({
      data: { ...previousMetadata, full_name: normalizedName, avatar_url: nextAvatarUrl },
    });

    if (authError) {
      if (uploadedPath) await supabase.storage.from(PROFILE_PHOTO_BUCKET).remove([uploadedPath]);
      throw new Error(authError.message);
    }

    const { error: profileError } = await supabase.from("profiles").upsert(
      {
        user_id: user.id,
        email: user.email ?? null,
        full_name: normalizedName,
        avatar_url: nextAvatarUrl,
      },
      { onConflict: "user_id" },
    );

    if (profileError) {
      await supabase.auth.updateUser({ data: previousMetadata });
      if (uploadedPath) await supabase.storage.from(PROFILE_PHOTO_BUCKET).remove([uploadedPath]);
      throw new Error(profileError.message);
    }

    const avatarSrc = await getAvatarSource(nextAvatarUrl);
    setProfile({ fullName: normalizedName, email: user.email ?? "", avatarUrl: nextAvatarUrl, avatarSrc });

    if (
      uploadedPath &&
      profile.avatarUrl &&
      profile.avatarUrl.startsWith(`${user.id}/`) &&
      profile.avatarUrl !== uploadedPath
    ) {
      await supabase.storage.from(PROFILE_PHOTO_BUCKET).remove([profile.avatarUrl]);
    }
  };

  return { profile, loading, refreshProfile, saveProfile };
};