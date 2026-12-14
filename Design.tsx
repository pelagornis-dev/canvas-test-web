import { Button, Badge, Separator, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Label, Input } from "@zukhruf/shadcn";
import "@zukhruf/shadcn/styles.css";
import "./design.css";
export function DesignPage1() { return (<section className="dark min-h-full bg-background text-foreground antialiased design-1"><header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur design-2"><div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 design-3"><div className="text-lg font-semibold tracking-tight design-4">{"Northline"}</div>
<nav className="hidden items-center gap-1 design-5" aria-label={"Primary"}><a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-6" href={"/"}>{"Home"}</a>
<a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-7" href={"/product/"}>{"Product"}</a>
<a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-8" href={"/contact/"}>{"Contact"}</a></nav>
<Button className="design-9" focusableWhenDisabled={false} nativeButton={true} size={"sm"}>{"Get started"}</Button></div></header>
<main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-10 design-10"><section className="flex flex-col gap-6 design-11"><Badge className="design-12">{"New — shadcn landing"}</Badge>
<h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance design-13">{"Ship a calm product site with real components."}</h1>
<p className="max-w-2xl text-base text-muted-foreground design-14">{"Northline is a responsive landing built in Pelagornis Design with @zukhruf/shadcn. One canvas, folder routes, and components that travel into the published Vite site."}</p>
<div className="flex flex-col gap-3 design-15"><Button className="design-16" focusableWhenDisabled={false} nativeButton={true} size={"lg"}>{"Start free"}</Button>
<Button className="design-17" focusableWhenDisabled={false} nativeButton={true} size={"lg"} variant={"outline"}>{"View product"}</Button></div></section>
<Separator className="design-18" orientation={"horizontal"}>{"Separator"}</Separator>
<section className="grid grid-cols-1 gap-4 design-19"><Card className="w-full min-w-0 overflow-visible design-20"><CardHeader className="design-21"><CardTitle className="design-22">{"Composable cards"}</CardTitle>
<CardDescription className="design-23">{"Header, title, and content stay nested the way shadcn expects."}</CardDescription></CardHeader>
<CardContent className="design-24">{"Export keeps the same tree, so the published site matches the canvas."}</CardContent></Card>
<Card className="w-full min-w-0 overflow-visible design-25"><CardHeader className="design-26"><CardTitle className="design-27">{"Responsive first"}</CardTitle>
<CardDescription className="design-28">{"Mobile stacks. Desktop opens into three columns."}</CardDescription></CardHeader>
<CardContent className="design-29">{"Breakpoints use min-width rules so Tailwind-style layouts survive export."}</CardContent></Card>
<Card className="w-full min-w-0 overflow-visible design-30"><CardHeader className="design-31"><CardTitle className="design-32">{"Folder routes"}</CardTitle>
<CardDescription className="design-33">{"Links like #product become /product/ on publish."}</CardDescription></CardHeader>
<CardContent className="design-34">{"Each screen is a folder with its own index.html for static hosts."}</CardContent></Card></section></main>
<footer className="border-t design-35"><div className="mx-auto flex w-full max-w-6xl px-4 py-6 text-sm text-muted-foreground design-36">{"© Northline — built with shadcn in Pelagornis Design"}</div></footer></section>); }
export function DesignPage2() { return (<section className="dark min-h-full bg-background text-foreground antialiased design-37"><header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur design-38"><div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 design-39"><div className="text-lg font-semibold tracking-tight design-40">{"Northline"}</div>
<nav className="hidden items-center gap-1 design-41" aria-label={"Primary"}><a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-42" href={"/"}>{"Home"}</a>
<a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-43" href={"/product/"}>{"Product"}</a>
<a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-44" href={"/contact/"}>{"Contact"}</a></nav>
<Button className="design-45" focusableWhenDisabled={false} nativeButton={true} size={"sm"}>{"Get started"}</Button></div></header>
<main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-10 design-46"><h1 className="text-3xl font-semibold tracking-tight design-47">{"Product"}</h1>
<p className="max-w-2xl text-muted-foreground design-48">{"A focused kit for marketing pages: navigation, cards, forms, and actions from one shadcn package."}</p>
<section className="grid grid-cols-1 gap-4 design-49"><Card className="w-full min-w-0 overflow-visible design-50"><CardHeader className="design-51"><CardTitle className="design-52">{"Design once"}</CardTitle>
<CardDescription className="design-53">{"Author screens in the canvas."}</CardDescription></CardHeader>
<CardContent className="design-54">{"Desktop and mobile share the same components with responsive overrides."}</CardContent>
<CardFooter className="design-55"><Button className="design-56" focusableWhenDisabled={false} nativeButton={true} variant={"secondary"} size={"sm"}>{"Open docs"}</Button></CardFooter></Card>
<Card className="w-full min-w-0 overflow-visible design-57"><CardHeader className="design-58"><CardTitle className="design-59">{"Publish cleanly"}</CardTitle>
<CardDescription className="design-60">{"Vite + Tailwind site output."}</CardDescription></CardHeader>
<CardContent className="design-61">{"Git Publish pushes the folder routes to GitHub without hand-editing the tree."}</CardContent>
<CardFooter className="design-62"><Button className="design-63" focusableWhenDisabled={false} nativeButton={true} variant={"secondary"} size={"sm"}>{"See contact"}</Button></CardFooter></Card></section></main></section>); }
export function DesignPage3() { return (<section className="dark min-h-full bg-background text-foreground antialiased design-64"><header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur design-65"><div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 design-66"><div className="text-lg font-semibold tracking-tight design-67">{"Northline"}</div>
<nav className="hidden items-center gap-1 design-68" aria-label={"Primary"}><a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-69" href={"/"}>{"Home"}</a>
<a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-70" href={"/product/"}>{"Product"}</a>
<a className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground design-71" href={"/contact/"}>{"Contact"}</a></nav>
<Button className="design-72" focusableWhenDisabled={false} nativeButton={true} size={"sm"}>{"Get started"}</Button></div></header>
<main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-8 px-4 py-10 design-73"><section className="flex flex-col gap-4 design-74"><h1 className="text-3xl font-semibold tracking-tight design-75">{"Contact"}</h1>
<p className="text-muted-foreground design-76">{"Tell us what you are shipping. We reply within one business day."}</p>
<a className="text-sm font-medium underline-offset-4 hover:underline design-77" href={"mailto:hello@northline.dev"}>{"hello@northline.dev"}</a></section>
<Card className="design-78"><CardHeader className="design-79"><CardTitle className="design-80">{"Send a note"}</CardTitle>
<CardDescription className="design-81">{"Name, email, and a short message."}</CardDescription></CardHeader>
<CardContent className="design-82"><div className="flex flex-col gap-4 design-83"><div className="flex flex-col gap-2 design-84"><Label className="design-85">{"Name"}</Label>
<Input className="design-86" placeholder={"Ada Lovelace"} type={"text"} /></div>
<div className="flex flex-col gap-2 design-87"><Label className="design-88">{"Email"}</Label>
<Input className="design-89" placeholder={"ada@example.com"} type={"email"} /></div>
<div className="flex flex-col gap-2 design-90"><Label className="design-91">{"Message"}</Label>
<Input className="design-92" placeholder={"What are you building?"} /></div></div></CardContent>
<CardFooter className="design-93"><Button className="design-94" focusableWhenDisabled={false} nativeButton={true}>{"Send message"}</Button></CardFooter></Card></main></section>); }
export default DesignPage1;
