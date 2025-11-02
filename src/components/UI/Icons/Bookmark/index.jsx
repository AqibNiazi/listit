import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark as farRegularBookmark } from "@fortawesome/free-regular-svg-icons";
import { faBookmark as farSolidBookmark } from "@fortawesome/free-solid-svg-icons";
const Bookmark = ({ className, filled }) => {
  const icon = filled ? farSolidBookmark : farRegularBookmark;
  return <FontAwesomeIcon icon={icon} className={className} />;
};

export default Bookmark;
