import { UMKM, User } from "@/types/models";

export default function AccountPage() {
  const user:User = {
    id: 1,
    name: "John Doe",
    email: "personal@umkm.com",
    role: "umkm",
    created_at: "",
    updated_at:""
  };



  return (
    <div>
      <div className="p-6">
        <div className="flex items-center">
          <img
            className="w-16 h-16 object-cover object-center rounded-full bg-slate-200 overflow-hidden"
            src={
              user?.image ??
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1a87AXvPKKu16P1lg-M-m7WVFNJwxmHQ22QEZw5_r6CqLI551y9Cr2P-U&s=10"
            }
          />
          <div className="">
            <div className="text-sm">{user.name}</div>
            <div className="text-sm text-slate-600">{user.email}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
