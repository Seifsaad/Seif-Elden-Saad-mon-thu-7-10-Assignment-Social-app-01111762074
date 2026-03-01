import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Image,
} from "@heroui/react";
import MyCardHeader from "../CardHeader/CardHeader";
import { Link } from "react-router-dom";
import PostDetails from "../components/PostDetails/PostDetails";
import CommentCreation from "../CommentCreation/CommentCreation";
import { useContext } from "react";
import { authContext } from "../context/AuthContext";

const STATIC_IMG = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function PostCard({ posts, isPostDetails = false, comments ,queryKey}) {
  const { body, id, image, user, createdAt, topComment, commentsCount } = posts;
  const { photo, name ,_id } = user;
  const firstComment = topComment;
  
  const {userId}=useContext(authContext)
  
  return (

    <Card>
      <div className="flex justify-between">
        <MyCardHeader photo={photo} name={name} createdAt={createdAt} userCardId={_id} cardId={id} cardType="post" queryKey={queryKey} postBody={body} postImage={image} />
        <div className="cursor-pointer me-3">
          <h6>X</h6>
        </div>
      </div>
      <Divider />
      <CardBody>
        <p>{body}</p>
        {image && <img src={image} alt={body} />}
      </CardBody>
      <Divider />
      <CardFooter className="flex justify-between">
        <div>
          <h6>
            <i className="fa fa-thumbs-up"></i> Like
          </h6>
        </div>
        <Divider orientation="vertical" className="h-5 w-0.5" />
        <div>
          <h6>
            <i className="fa fa-comment"></i> Comment
          </h6>
        </div>
        <Divider orientation="vertical" className="h-5 w-0.5" />
        <div>
          <h6>
            <i className="fa fa-share"></i> Share
          </h6>
        </div>
      </CardFooter>

      {!isPostDetails && commentsCount > 1 && (
        <Link
          to={`/PostDetails/${id}`}
          className="text-blue-500 mx-auto cursor-pointer"
        >
          show more comments...
        </Link>
      )}
      {!isPostDetails && firstComment && (
        <CardFooter className="flex flex-wrap p-2">
          <MyCardHeader
            photo={firstComment?.commentCreator?.photo}
            name={firstComment?.commentCreator?.name}
            createdAt={createdAt}
            userCardId={firstComment?.commentCreator?._id}
            commentId={firstComment?._id}
            cardId={id}
            cardType='comment'
            queryKey={queryKey}
          />
          <p className=" ms-3">{firstComment.content}</p>
        </CardFooter>
      )}

      
      {isPostDetails &&
        commentsCount > 0 &&
        comments?.map((comment) => (
          <CardFooter className="flex flex-wrap p-2">
            <MyCardHeader
              photo={comment?.commentCreator?.photo}
              name={comment?.commentCreator?.name}
              createdAt={createdAt}
              userCardId={comment?.commentCreator?._id}
              commentId={comment?._id}
              cardId={id}
              cardType='comment'
              queryKey={queryKey}
              

            />
            <p className=" ms-3">{comment.content}</p>
          </CardFooter>
        ))}

        <CommentCreation id={id} queryKey={queryKey}/>

    </Card>
  );
}





