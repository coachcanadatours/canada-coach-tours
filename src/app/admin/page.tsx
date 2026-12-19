import type { Metadata } from "next";
import { AdminEnquiriesDashboard } from "@/components/AdminEnquiriesDashboard";

export const metadata: Metadata = {
  title: "Daily Enquiries Dashboard | Coach Canada Tours Admin",
  description: "Internal dispatch dashboard for monitoring daily charter bus enquiries.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminPage() {
  return <AdminEnquiriesDashboard />;
}
