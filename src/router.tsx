import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Curriculum } from "./pages/Curriculum";
import { Profiles } from "./pages/Profiles";
import { CurriculumContainer, PageContainer } from "./components/ui/Page";

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PageContainer />}>
                    <Route path="/" element={<Profiles />} />

                    {/* CurriculumContainer é a folha A4 de impressão. */}
                    <Route element={<CurriculumContainer />}>
                        <Route path="/curriculo/:person/:folder" element={<Curriculum />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
