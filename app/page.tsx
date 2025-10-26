import CityEventsCarousel from "./components/Body";
import EventsNearCarousel from "./components/Nbody";

export default function Home() {
  return (
    <>
      <main>
        <CityEventsCarousel />
        <EventsNearCarousel />
      </main>
    </>
  );
}
