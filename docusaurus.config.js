module.exports = {
  title: "OVYON OS Data Science Portal",
  tagline: "The one stop shop to explore the data of your home",
  url: "https://data.ovyon.io",
  baseUrl: "/",
  favicon: "img/brand/favicon.png",
  organizationName: "ovyon", // Usually your GitHub org/user name.
  projectName: "data.ovyon", // Usually your repo name.
  themeConfig: {
    navbar: {
      title: "Data Science",
      logo: {
        alt: "OVYON OS",
        src: "img/brand/logo.svg",
        srcDark: "img/brand/logo.svg",
      },
      items: [
        { to: "/docs/data", label: "Docs", position: "left" },
        { to: "/docs/quick-start", label: "Quick Start", position: "left" },
        // { to: "/blog", label: "Blog", position: "left" },
      ],
    },
    footer: {
      logo: {
        alt: "OVYON OS",
        src: "img/brand/logo-white.svg",
        height: "30px",
        href: "https://www.ovyon.io",
      },
      style: "dark",
      links: [
        {
          title: "Social",
          items: [
            // {
            //   label: "Blog",
            //   to: "blog",
            // },
            {
              label: "GitHub",
              href: "https://github.com/ovyon/data.ovyon",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/hass_devs",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} OVYON OS. Built with Docusaurus.`,
    },
    image: "img/default-social.png",
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl:
            "https://github.com/ovyon/data.ovyon/edit/master/",
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],
};
