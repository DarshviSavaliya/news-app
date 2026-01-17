import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner'
import PropTypes from 'prop-types'

const News =(props)=>{
  const [articles,setArticles] = useState([])
  const [loading,setLoading] = useState(true)
  const [page,setPage] = useState(1)
  const [totalResults,setTotalResults] = useState(0)

  const updateNews = async ()=>{
    if (!props.apikey) {
      console.error('No API key provided. Set REACT_APP_NEWS_API in a .env file');
      setArticles([]);
      setTotalResults(0);
      setLoading(false);
      return;
    }

    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apikey}&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true)
    try {
      let data = await fetch(url);
      let parsedData = await data.json();
      if (parsedData && parsedData.status === 'ok') {
        setArticles(parsedData.articles || []);
        setTotalResults(parsedData.totalResults || 0);
      } else {
        console.error('News API error:', parsedData);
        setArticles([]);
        setTotalResults(0);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setArticles([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }
  
  useEffect(()=>{
    updateNews();
  },[page])

  const handlePreClick = () => {
      setPage(prevPage => Math.max(prevPage - 1, 1));
  }

  const handleNextClick = () => {
      setPage(prevPage => prevPage + 1);
  }


    const maxPage = Math.ceil(totalResults / props.pageSize) || 1;

    return (
      <div>
        <div className='container my-3'>
          <h2 className="text-center" style={{marginTop: '90px'}}>NewsBook - Top HeadLines</h2>
          {loading && <Spinner/>}
          <div className='row'>
            {!loading && articles && articles.length > 0 ? (
              articles.map((element) =>
                <div className='col-md-4' key={element.url}>
                  <NewsItem
                    title={element.title ? element.title.slice(0, 45) : ""}
                    description={element.description ? element.description.slice(0, 88) : "no description"}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                  />
                </div>
              )
            ) : (!loading && <p className="text-center">No articles to display.</p>)}
          </div>
          <div className='container d-flex justify-content-between'>
            <button disabled={page <= 1} type="button" className="btn btn-dark" onClick={handlePreClick}>&larr; Previous</button>
            <button disabled={page >= maxPage} type="button" className="btn btn-dark" onClick={handleNextClick}>Next &rarr;</button>
          </div>
        </div>
      </div>
    )
  }

News.defaultProps = {
        country: "us",
        pageSize: 17,
        category: 'general'
  }

News.propTypes = {
        country : PropTypes.string,
        pageSize : PropTypes.number,
        category : PropTypes.string
   }

export default News
