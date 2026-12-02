export default function AuthLayout({ children }: LayoutProps<"/auth">) {
  return <main className="w-full h-screen flex justify-center items-center">{children}</main>;
}
