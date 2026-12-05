import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white">
      <div className="m-auto max-w-275 overflow-auto px-10 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Tweety</h1>
        <nav className="flex gap-4">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/products" className="hover:underline">
            Products
          </Link>
          <Link href="/products" className="hover:underline">
            Explore Tweets
          </Link>{" "}
          <Link href="/products" className="hover:underline">
            Post a Tweet
          </Link>
          <Link href="/products" className="hover:underline">
            Trending
          </Link>
          <Link href="/products" className="hover:underline">
            My Profile
          </Link>
        </nav>
      </div>
    </header>
  );
}
