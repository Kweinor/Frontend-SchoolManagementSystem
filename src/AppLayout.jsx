import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideBar from "./SideBar";
import styled from "styled-components";
const Main = styled.main`
background-color: #fffff;
`
 const StyledAppLayout = styled.div`
 display: grid;
 grid-template-columns: 18rem 1fr;
 grid-template-rows: auto 1fr;
 height: 100vh;`
function AppLayout(){
    return(
        <StyledAppLayout>
       
        <SideBar/>
        <Main>

        <Outlet/>
        </Main>
        </StyledAppLayout>
    )
}
export default AppLayout;