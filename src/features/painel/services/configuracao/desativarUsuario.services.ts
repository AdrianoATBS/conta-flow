
import fetcher from "@/lib/fetcher";
export async function desativarUsuario() {
    return await fetcher<void>(`/api/Usuarios/desativar`,{
        method: "PUT",

    });

}