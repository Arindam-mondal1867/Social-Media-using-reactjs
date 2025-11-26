import { useContext, useRef } from "react";
import { PostListContext } from "../store/post-list-store";

const CreatePost = () => {
  const { addPost } = useContext(PostListContext);

  const userIdRef = useRef();
  const postTitleRef = useRef();
  const postBodyRef = useRef();
  const reactionsRef = useRef();
  const tagsRef = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();

    const userId = userIdRef.current.value;
    const postTitle = postTitleRef.current.value;
    const postBody = postBodyRef.current.value;
    const reactions = reactionsRef.current.value;
    const tags = tagsRef.current.value.trim().split(" ");

    userIdRef.current.value=" ";
    postTitleRef.current.value=" ";
     postBodyRef.current.value=" ";
     reactionsRef.current.value=" ";
     tagsRef.current.value=" ";



    


    addPost(userId, postTitle, postBody, reactions, tags);
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>

      <div className="mb-3">
        <label htmlFor="userId" className="form-label">Enter your userId here</label>
        <input type="text" ref={userIdRef} className="form-control" id="userId" />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post Title</label>
        <input type="text" ref={postTitleRef} className="form-control" id="title" />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">Post content</label>
        <textarea ref={postBodyRef} rows="4" className="form-control" id="body" />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">Number of reactions</label>
        <input type="text" ref={reactionsRef} className="form-control" id="reactions" />
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Enter Your Hashtags Here</label>
        <input type="text" ref={tagsRef} className="form-control" id="tags" />
      </div>

      <button type="submit" className="btn btn-primary">POST</button>
    </form>
  );
};

export default CreatePost;
