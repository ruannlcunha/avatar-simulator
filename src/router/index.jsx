import { createHashRouter } from "react-router-dom";
import { 
  AvatarScreen,
  DiarioScreen,
  ExplorarScreen,
  HomeScreen,
  NovoJogoScreen,
  RootScreen,
  StartScreen,
} from "../ui/screens";

export const router = createHashRouter([
  {
    path: "*",
    element: <RootScreen />,
  },
  { 
    path: `/`,
    element: <RootScreen />,
    children: [
      {
        path: `/`,
        element: <StartScreen />,
      },
      {
        path: `/novo-jogo`,
        element: <NovoJogoScreen />,
      },
      {
        path: `/home`,
        element: <HomeScreen />,
      },
      {
        path: `/avatar`,
        element: <AvatarScreen />,
      },
      {
        path: `/explorar`,
        element: <ExplorarScreen />,
      },
      {
        path: `/diario`,
        element: <DiarioScreen />,
      },
    ],
  },
]);
