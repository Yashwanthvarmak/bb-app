import BodyBanner from "./BodyBanner";
import BodyPromotion from "./BodyPromotion";
import BodyTopCategoryBar from "./BodyTopCategoryBar";

export default function Body() {
    return(<>
    <div>
        <BodyTopCategoryBar />
        <BodyBanner />
        <BodyPromotion />
    </div>
    </>)
}