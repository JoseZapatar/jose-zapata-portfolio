import { notFound } from "next/navigation";

// Unknown paths under a language render that language's 404 instead of the framework default.
export default function CatchAll() {
  notFound();
}
