import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTimelinePosts } from '../../api/PostRequest';
import Post from '../Post/Post';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const { user } = useSelector((state) => state.authReducer.authData);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await getTimelinePosts(user._id);
      setPosts(data);
    };
    fetchPosts();
  }, [dispatch, user._id]);

  return (
    <div className="Posts">
      {posts.map((post) => (
        <Post data={post} key={post._id} />
      ))}
    </div>
  );
};

export default Posts;