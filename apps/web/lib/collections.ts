export const collections = ["site_settings","homepage_sections","services","cash_status","mint_status","locations","staff","testimonials","faqs","blog_posts","promotions","announcements","enquiries","chat_conversations","chat_messages"] as const;
export type Collection = typeof collections[number];
export const publicCollections: Collection[] = ["site_settings","homepage_sections","services","cash_status","mint_status","locations","staff","testimonials","faqs","blog_posts","promotions","announcements"];
export const adminCollections: Collection[] = [...collections];