import PageTemplate from "@/components/page-template";

export default function DepartmentsPage() {
  const departments = [
    {
      name: "Informatique",
      specialties: ["Génie logiciel et Sciences de l'information"],
    },
    {
      name: "Informatique industrielle",
      specialties: [
        "Automatique et Informatique Industrielle",
        "Internet des objets et systèmes embarqués",
      ],
    },
    {
      name: "Télécommunications",
      specialties: [
        "Technologies de l'Information et de la Communication",
        "Ingénierie des Réseaux et Systèmes",
      ],
    },
  ];

  return (
    <PageTemplate
      title="Départements"
      description="Choisissez un département pour afficher ses spécialités disponibles."
    >
      <ul className="page-list">
        {departments.map((department) => (
          <li key={department.name}>
            <details className="department-picker">
              <summary>{department.name}</summary>
              <ul className="specialty-list">
                {department.specialties.map((specialty) => (
                  <li key={specialty}>{specialty}</li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>
    </PageTemplate>
  );
}
