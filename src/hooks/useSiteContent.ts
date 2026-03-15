import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export function useSiteContent<T = any>(sectionKey: string, fallback: T): { data: T; loading: boolean } {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("site_content")
      .select("content")
      .eq("section_key", sectionKey)
      .maybeSingle()
      .then(({ data: row }) => {
        if (row?.content) setData(row.content as T);
        setLoading(false);
      });
  }, [sectionKey]);

  return { data, loading };
}
