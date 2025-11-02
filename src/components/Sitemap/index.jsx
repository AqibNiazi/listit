import React, { useEffect, useState } from "react";
import { clientBaseURL, clientEndPoints } from "@api/constants";

const Sitemap = () => {
  const [sitemapContent, setSitemapContent] = useState("");

  useEffect(async () => {
    const response = await clientBaseURL.get(`${clientEndPoints?.sitemap}`);
    setSitemapContent(response?.data);
  }, []);

  return <pre>{sitemapContent}</pre>;
};

export default Sitemap;
