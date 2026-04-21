import {useQuery} from "@tanstack/react-query";
import {fetchJobs} from "../services/api"

export const useJobs=()=>{
    return useQuery({
        queryKey: ["jobs"],
        queryFn: fetchJobs,
    });
};