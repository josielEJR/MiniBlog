import { Link } from 'react-router-dom';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.about}>
        <h2>
          Sobre o mini <span>Blog</span>
        </h2>
        <p>
          Este é um mini blog criado com React e Firebase.
        </p>
        <Link to="/posts/create" className='btn'>
          Criar um post
        </Link>
    </div>
  )
}

export default About