import  fetcher  from "@/lib/fetcher";
export async function removerUsuario() {
    return await fetcher<void>(`/api/Usuarios/deletar`,{
        method: "DELETE",

    });
}