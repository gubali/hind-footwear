import Image from 'next/image';

const team = [
  { name: 'Marcus Vance', role: 'Head of Global Logistics', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop' },
  { name: 'Elena Rostova', role: 'Chief Footwear Designer', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop' },
  { name: 'David Chen', role: 'Director of B2B Accounts', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' },
];

export default function TeamSection() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Wholesale Leadership Team</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {team.map((member) => (
          <div key={member.name} className="bg-white p-4 rounded-xl border border-slate-200 text-center">
            <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
              <Image src={member.image} alt={member.name} fill className="object-cover" />
            </div>
            <h3 className="font-bold text-slate-900">{member.name}</h3>
            <p className="text-xs text-slate-500 mt-1">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
