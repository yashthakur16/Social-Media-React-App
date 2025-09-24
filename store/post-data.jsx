import { createContext, useEffect, useReducer, useState } from "react";

export const PostData = createContext({});

let reducer = (state, action) => {
  let newObj = [];
  if (action.type === "ADD") {
    newObj = [...state, { title: action.t, body: action.b, id: action.u }];
  }

  if (action.type === "DEL") {
    newObj = state.filter((i) => i.id !== action.id);
  }

  return newObj;
};

let PostDataProvider = (props) => {
  let [post, dispatchPost] = useReducer(reducer, []);

  let addPost = (posts) => {
    let action = {
      type: "ADD",
      t: posts.title,
      b: posts.body,
      u: posts.userId,
    };
    console.log(posts);
    dispatchPost(action);
  };

  let removePost = (id) => {
    let action = {
      type: "DEL",
      id: id,
    };
    dispatchPost(action);
  };
  return (
    <PostData.Provider
      value={{
        posts: post,
        addPost: addPost,
        removePost: removePost,
      }}
    >
      {props.children}
    </PostData.Provider>
  );
};

export default PostDataProvider;
