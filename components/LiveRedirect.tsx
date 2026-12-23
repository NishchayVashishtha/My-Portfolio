"use client";

import { useEffect } from "react";

interface LiveRedirectProps {
  url: string;
}

export default function LiveRedirect({ url }: LiveRedirectProps) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return null;
}
