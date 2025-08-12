import { AuthGuard } from "@/components/modules/auth/ui/components/auth-guard";
import { OrganizationGuard } from "@/components/modules/auth/ui/components/organization-guard";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthGuard>
      <OrganizationGuard>{children}</OrganizationGuard>
    </AuthGuard>
  );
};

export default Layout;
