import { DesignPage1, DesignPage2, DesignPage3 } from "./Design";

const routes = [
  { path: "/", Page: DesignPage1 },
  { path: "/product", Page: DesignPage2 },
  { path: "/contact", Page: DesignPage3 },
];

export default function App() {
  const pathname = decodeURIComponent(window.location.pathname).replace(/\/+$/, "") || "/";
  const route = routes.find((entry) => entry.path === pathname) ?? routes[0];
  if (!route) return null;
  const Page = route.Page;
  return <Page />;
}
