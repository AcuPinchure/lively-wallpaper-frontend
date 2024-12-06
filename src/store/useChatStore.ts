import { create } from "zustand";
import { ChatStore } from "./types";

const useChatStore = create<ChatStore>((set) => ({
  loading: false,
  online: true,
  expand: false,
  currMessage: "",
  prevMessages: [],
  expression: "default",
  expressionOverwrite: null,
  options: [],
  setLoading: (loading: boolean) => set({ loading }),
  setOnline: (online: boolean) => set({ online }),
  setExpand: (expand: boolean) => set({ expand }),
  setCurrMessage: (currMessage: string) => set({ currMessage }),
  setPrevMessages: (prevMessages: string[]) => set({ prevMessages }),
  setOptions: (options) => set({ options }),
  setExpression: (expression) => set({ expression }),
  setExpressionOverwrite: (expression) =>
    set({ expressionOverwrite: expression }),
}));

export default useChatStore;
