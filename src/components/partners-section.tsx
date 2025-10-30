import { BmwLogo, FerrariLogo, FordLogo, LamborghiniLogo, MercedesLogo, RollsRoyceLogo, TeslaLogo } from "./logos";

const logos = [
    <TeslaLogo className="h-10 w-auto text-muted-foreground" />,
    <FordLogo className="h-10 w-auto text-muted-foreground" />,
    <BmwLogo className="h-10 w-auto text-muted-foreground" />,
    <MercedesLogo className="h-10 w-auto text-muted-foreground" />,
    <LamborghiniLogo className="h-10 w-auto text-muted-foreground" />,
    <RollsRoyceLogo className="h-10 w-auto text-muted-foreground" />,
    <FerrariLogo className="h-10 w-auto text-muted-foreground" />,
]

export function PartnersSection() {
    const extendedLogos = [...logos, ...logos, ...logos];
    return (
        <section className="py-16 md:py-24 bg-secondary">
            <div className="container text-center">
                 <p className="text-muted-foreground">Trusted by many</p>
                 <h2 className="text-4xl font-bold tracking-tight mt-2">+200 Rental Companies And Brokers <br/> Have Chosen TopRentapp</h2>
            </div>
            <div
                className="relative mt-12 w-full overflow-hidden"
                style={{
                    maskImage: 'linear-gradient(to right, transparent, white 10%, white 90%, transparent)',
                }}
            >
                <div className="animate-scroll-x flex">
                    {extendedLogos.map((logo, index) => (
                    <div key={index} className="mx-8 flex-shrink-0">
                        {logo}
                    </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
