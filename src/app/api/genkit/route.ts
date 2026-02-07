export const dynamic = "force-dynamic";
import createApp from "@genkit-ai/next";
import '@/ai/dev';

const handler = createApp();

export { handler as GET, handler as POST };
