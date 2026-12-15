import { repo } from "@/lib/db";
import { EnquiryTable } from "@/components/admin/enquiry-table";

export const metadata = { title: "Enquiries" };

export default async function EnquiriesAdmin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const enquiries = await repo.listEnquiries();
  return (
    <div>
      <h1 className="text-4xl font-bold">Customer enquiries</h1>
      <p className="mb-6 text-ink/60">
        Every WhatsApp button click and contact-form submission is logged here. Track each lead from <em>New</em> to <em>Order placed</em>.
      </p>
      <EnquiryTable enquiries={enquiries} initialStatus={(await searchParams).status} />
    </div>
  );
}
