import PageBodyHeader from "@/components/layouts/page-body-header";

const DashboardPage = () => {
  return (
    <main className="space-y-6">
      <PageBodyHeader
        title="Dashboard"
        description="Bienvenue sur votre tableau de bord"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded border border-muted/30 bg-white p-6">
          <p className="text-sm text-muted">Carte exemple 1</p>
          <p className="text-2xl font-bold text-dark mt-1">0</p>
        </div>
        <div className="rounded border border-muted/30 bg-white p-6">
          <p className="text-sm text-muted">Carte exemple 2</p>
          <p className="text-2xl font-bold text-dark mt-1">0</p>
        </div>
        <div className="rounded border border-muted/30 bg-white p-6">
          <p className="text-sm text-muted">Carte exemple 3</p>
          <p className="text-2xl font-bold text-dark mt-1">0</p>
        </div>
      </div>
    </main>
  );
};

export default DashboardPage;
