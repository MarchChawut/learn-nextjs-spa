'use client';
import AppLogo from "../../components/AppLogo";
import dynamic from "next/dynamic";
import AppLoading from "../../components/AppLoading";
import App from "next/app";

const AppAdsDynamic = dynamic(() => import("@/app/components/AppAds"), {
  loading: () => <AppLoading />,
  ssr: false,
});

export default function About() {
  return (
    <div className="p-10 bg-green-200 m-10">
      <AppLogo />
      About Page
      <hr />
      <AppAdsDynamic />
    </div>
  );
}
