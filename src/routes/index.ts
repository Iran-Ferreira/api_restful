import { Router } from "express"
import UserRoutes from "../features/users/user.routes";
import CategoryRoutes from "../features/categories/category.routes";
import VideoRoutes from "../features/videos/video.routes";

const routes = Router()

routes.use(UserRoutes)
routes.use(CategoryRoutes)
routes.use(VideoRoutes)

export default routes