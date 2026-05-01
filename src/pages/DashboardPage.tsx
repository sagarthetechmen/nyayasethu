import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Loader2, MessageSquare, Trash2, Plus, Building2, User as UserIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface QueryRow {
  id: string;
  question: string;
  category: string | null;
  user_type: string;
  created_at: string;
}

const DashboardPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [queries, setQueries] = useState<QueryRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("query_history")
      .select("id, question, category, user_type, created_at")
      .order("created_at", { ascending: false });
    if (error) {
      toast({ title: "Failed to load history", description: error.message, variant: "destructive" });
    } else {
      setQueries(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("query_history").delete().eq("id", id);
    if (error) {
      toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    } else {
      setQueries((q) => q.filter((x) => x.id !== id));
      toast({ title: "Deleted" });
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-2">
              Welcome back<span className="text-gold-gradient">.</span>
            </h1>
            <p className="text-muted-foreground">
              {user?.email} — your saved legal questions
            </p>
          </div>
          <Link to="/ask">
            <Button variant="hero">
              <Plus className="h-4 w-4 mr-2" /> New Question
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : queries.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No questions yet</h3>
            <p className="text-muted-foreground mb-6">
              Ask your first legal question to start building your history.
            </p>
            <Link to="/ask">
              <Button variant="hero">Ask a Question</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {queries.map((q) => (
              <div key={q.id} className="glass rounded-xl p-4 sm:p-5 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {q.category && <Badge variant="secondary">{q.category}</Badge>}
                    <Badge variant="outline" className="gap-1">
                      {q.user_type === "Business" ? <Building2 className="h-3 w-3" /> : <UserIcon className="h-3 w-3" />}
                      {q.user_type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {new Date(q.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base line-clamp-2">{q.question}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(q.id)}
                  aria-label="Delete query"
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DashboardPage;