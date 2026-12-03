import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found">
        <p>This address does not match a page on the site.</p>
      </PageIntro>
      <Link href="/" className="button button-primary">
        Go to the home page
      </Link>
    </>
  );
}
