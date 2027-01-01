type Env=Record<string,string|undefined>;
type Details={origin:string;claim:string;memberId?:string;domain?:string;requestId?:string};
type OrderInfo={id:string;amount:number;currency:string;sku:string;brand:string;domain:string;paid:boolean;status:string};
type OrderRow={id:string;created:number;domain:string;status:string};
export function createCommerce(args:{product:'merit'|'seek';env:Env}):{open(args:Details):Promise<{id:string;url:string}>;receipt(args:{id:string;claim:string;memberId?:string}):Promise<OrderInfo>;listPaid():Promise<{orders:OrderRow[];complete:boolean}>;markFulfilled(id:string,reference:string):Promise<{status:string}>;randomToken():string};
