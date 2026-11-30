import Receipt from "../../../components/Receipt";
export const metadata={title:"Order receipt",robots:{index:false,follow:false}};
export default async function Order({params}){return <Receipt id={(await params).id}/>}
