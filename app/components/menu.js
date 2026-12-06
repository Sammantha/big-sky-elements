import Image from "next/image";

export default function Menu() {
  return (
    <div className="bg-mist-900 flex flex-row p-2 items-center justify-center shadow-lg">
        <div className="px-3">
            <Image width={1179} height={1183} className="w-25" loading="eager" src="/img/bigskyelementslogo.png" alt="Big Sky Element Fire Extinguishers Logo" />
        </div>
    </div>
  );
}
