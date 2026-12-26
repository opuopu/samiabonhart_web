// Universal links file. Must be served as JSON without a file extension.
export const dynamic = "force-static";

export function GET() {
  const appId = `${process.env.APPLE_TEAM_ID ?? ""}.${process.env.APP_BUNDLE_ID ?? ""}`;
  const body = {
    applinks: {
      details: [{ appIDs: [appId], components: [{ "/": "/c/*" }, { "/": "/reset-password" }] }],
    },
  };
  return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
}
