import NavBar from "@/components/NavBar";
import FooterSection from "@/components/footer-section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Check, Wifi, Bath, Users } from "lucide-react";

export default async function RoomDetails(props) {
    const params = await props.params;
    // Static data matching the main page
    const rooms = [
        {
            id: 1,
            title: "Single Room",
            image: "/single.jpg",
            price: "$10/night",
            description: "Spacious and elegant accommodations with premium amenities.",
            details: "Our Single Room offers a perfect blend of comfort and style. Features include a king-size bed, work desk, high-speed Wi-Fi, and a modern bathroom with luxury toiletries. Ideal for solo travelers seeking a quiet and productive stay.",
            features: ["King-size Bed", "Free High-speed Wi-Fi", "Modern Bathroom", "Work Desk", "24/7 Room Service"]
        },
        {
            id: 2,
            title: "Double Room",
            image: "/double.jpg",
            price: "$15/night",
            description: "Modern comfort with a touch of sophistication for business travelers.",
            details: "The Double Room is designed for sharing without compromise. Enjoy two queen-size beds, a seating area, 55-inch smart TV, and panoramic city views. Perfect for colleagues or friends who want luxury and space.",
            features: ["Two Queen-size Beds", "City Views", "55-inch Smart TV", "Seating Area", "Mini Bar"]
        },
        {
            id: 3,
            title: "Family Suite",
            image: "/family.jpg",
            price: "$20/night",
            description: "Perfect for family getaways with separate living areas.",
            details: "Experience luxury in our Family Suite. This spacious unit features a master bedroom, a separate living room with a sofa bed, a kitchenette, and two full bathrooms. Plenty of space for the whole family to relax and unwind.",
            features: ["Master Bedroom", "Separate Living Room", "Kitchenette", "Two Full Bathrooms", "Sofa Bed"]
        }
    ];

    // Need to unwrap params in Next.js 15? No, params is passed as prop.
    // But wait, in recent Next.js versions params is a Promise or needs to be awaited?
    // In Next.js 15, params is generic.
    // Let's assume standard behavior for now.

    const room = rooms.find((r) => r.id === parseInt(params.id));

    if (!room) {
        return (
            <div className="min-h-screen flex flex-col">
                <NavBar />
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <h1 className="text-2xl font-bold mb-4">Room Not Found</h1>
                    <Button asChild>
                        <Link href="/">Back to Home</Link>
                    </Button>
                </div>
                <FooterSection />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <NavBar />

            <main className="flex-1 pt-20">
                <div className="container mx-auto px-4 py-8">
                    <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary/80" asChild>
                        <Link href="/#rooms" className="flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" /> Back to Rooms
                        </Link>
                    </Button>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        <div className="overflow-hidden rounded-xl shadow-lg h-[400px] md:h-[500px] relative">
                            <img
                                src={room.image}
                                alt={room.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="flex flex-col justify-center">
                            <div className="inline-block rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 text-sm font-medium w-fit mb-4">
                                {room.price}
                            </div>
                            <h1 className="text-4xl font-bold font-serif mb-4">{room.title}</h1>
                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                {room.details}
                            </p>

                            <div className="mb-8">
                                <h3 className="text-xl font-semibold mb-4">Room Features</h3>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {room.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2 text-muted-foreground">
                                            <div className="h-2 w-2 rounded-full bg-blue-500" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Button size="lg" className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white" asChild>
                                <Link href="/#contact">
                                    Book This Room
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>

            <FooterSection />
        </div>
    );
}
