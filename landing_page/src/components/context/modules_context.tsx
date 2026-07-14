import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

interface Module {
  id: string;
  name: string;
  code: string;
}

interface ModuleContextType {
  modules: Module[];
  isLoading: boolean;
  error: string | null;
  fetchModules: () => Promise<void>;
  calculateTotal : (payload : any) => Promise<number>;
}

const ModuleContext = createContext<ModuleContextType | null>(null);

const urlPath = import.meta.env.VITE_API_BASE_URL;
export interface CalculateTotalPayload {
    employee_count : number,
    subscription_months : number, 
    selectedModules : string[]
}
export const ModuleContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  console.log("Mounting")
  const [modules, setModules] = useState<Module[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchModules = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(`${urlPath}/mdoules/get_modules`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch modules");
      }

      const result = await response.json();
      console.log("Result is " , result);

      setModules(result.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch modules"
      );
    } finally {
      setIsLoading(false);
    }
  };
  const calculateTotal = async (
    payload : CalculateTotalPayload
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      console.log("payload is " , payload)
      const response = await fetch(`${urlPath}/mdoules/calculate_total`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
          
        },
        body : JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Failed to calculate total");
      }

      const result = await response.json();
      

      return result.data;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to fetch calculate"
      );
    } finally {
      setIsLoading(false);
    }
  };

useEffect(()=>{
  console.log("RUnning")
  const loadModules = async () => {
    await fetchModules();
  };

  loadModules();
},[])
  return (
    <ModuleContext.Provider value={{  modules,  isLoading, error,  fetchModules, calculateTotal
      }}
    >
      {children}
    </ModuleContext.Provider>
  );
};

export const useModule = () => {
  const context = useContext(ModuleContext);

  if (!context) {
    throw new Error(
      "useModule must be used within ModuleContextProvider"
    );
  }

  return context;
};