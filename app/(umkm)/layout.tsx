import Tabs from "./components/Tabs";

export default function UmkmLayout({children}:{children:React.ReactNode}) {
    return <div className="pb-20">
    {children}
    <Tabs />
    </div>
}