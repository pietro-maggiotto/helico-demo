import type { Metadata } from "next";
import HomePage from "../home-page";

export const metadata: Metadata = {
  title: "Helico — Learn a trade in 6 months",
  description:
    "Become an electrician or plumber with hands-on lessons and feedback from an AI coach.",
};

export default function HomeEn() {
  return <HomePage lang="en" />;
}
