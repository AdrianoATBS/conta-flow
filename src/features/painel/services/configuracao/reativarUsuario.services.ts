import fetcher from "@/lib/fetcher";
export async function reativarUsuario() {
    return await fetcher<void>(`/api/Usuarios/reativar`,{
        method: "PUT",

    });
}