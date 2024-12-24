import { create } from "zustand";
import { ChatStore } from "./types";

const initData = JSON.parse(localStorage.getItem("initStore")!).chat as Omit<
  ChatStore,
  | "setLoading"
  | "setOnline"
  | "setExpand"
  | "setCurrMessage"
  | "setPrevMessages"
  | "setOptions"
  | "setExpression"
  | "setExpressionOverwrite"
>;

const useChatStore = create<ChatStore>((set) => ({
  loading: initData.loading,
  online: initData.online,
  expand: initData.expand,
  currMessage: initData.currMessage,
  prevMessages: initData.prevMessages,
  expression: initData.expression,
  expressionOverwrite: initData.expressionOverwrite,
  options: initData.options,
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
