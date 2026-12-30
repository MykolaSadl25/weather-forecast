//  вся секція після кліку по See More
import style from "../MoreInfo/MoreInfo.module.css"
function MoreInfo({ children }) {
  return <section className={style.container}>{children}</section>;
}

export default MoreInfo;