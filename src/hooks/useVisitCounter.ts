import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useVisitCounter = () => {
  const [count, setCount] = useState<number | null>(null);
  const [recentVisitors, setRecentVisitors] = useState(0);

  useEffect(() => {
    // Record a visit
    supabase.from("visits").insert({ page: "/" }).then();

    // Get total count
    supabase
      .from("visits")
      .select("id", { count: "exact", head: true })
      .then(({ count }) => {
        setCount(count ?? 0);
      });

    // Count visitors in the last 5 minutes as "active"
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    supabase
      .from("visits")
      .select("id", { count: "exact", head: true })
      .gte("visited_at", fiveMinAgo)
      .then(({ count }) => {
        setRecentVisitors(count ?? 0);
      });

    // Subscribe to realtime inserts
    const channel = supabase
      .channel("visits-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "visits" },
        () => {
          setCount((prev) => (prev !== null ? prev + 1 : 1));
          setRecentVisitors((prev) => prev + 1);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { count, recentVisitors };
};
