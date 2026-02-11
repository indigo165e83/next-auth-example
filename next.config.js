/** @type {import("next").NextConfig} */
module.exports = {
  output: "standalone",
  redirects: async () => [
    {
      source: "/auth",
      destination: "/",
      permanent: true,
    },
  ],  
}
