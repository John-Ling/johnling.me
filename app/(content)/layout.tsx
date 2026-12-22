import { Footer } from "@/components/shared";
import { Align } from "@/components/shared";
import { getUpdatedOn } from "@/lib/updated";
export default async function ContentLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<Align>{children}</Align>
			<Footer updatedOn={await getUpdatedOn()} />
		</>
	);
}
