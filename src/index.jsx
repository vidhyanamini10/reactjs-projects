/*
parent components and child components
- parent component is the one that renders the child component
- child component is the one that is rendered by the parent component
- parent component can pass data to child component through props
- child component can access the data passed by the parent component through props
- child component can also pass data to parent component through callback functions
- parent component can access the data passed by child component through callback functions
- parent component can also pass functions to child component as props
- child component can call the functions passed by parent component to pass data back to parent component
- this is how data flows in React: from parent to child and from child to parent
 */

import ReactDom from 'react-dom/client';

import { Fragment } from 'react';

export default TempFun;
const root = ReactDom.createRoot(document.getElementById('root'));

function HeaderFun() {
    return (
            <header >
                <img src="/react-logo.png" width="40px" alt="React Logo" />
                <h2 style={{ color: "skyblue"}}>React Facts</h2>
            </header>
    )
}

function MainContent(){
    return (
        <main>
                <h1>Reason I am excited to learn React</h1>
                <ol>
                    <li>React is a popular library, so I will be able to fit in with all the coolest devs out there! 😎</li>
                    <li>I am more likely to get a job as a front end developer if I know React</li>
                </ol>
            </main>
    )
}

function FooterFun(){
    return (
        <footer><small >© namini development. All rights reserved.</small></footer>
    )
}
function TempFun(){
    return (
        <>
            <HeaderFun/> 
            <MainContent/>
            <FooterFun/>
            
           
        </>
    );

}

root.render(
    <TempFun/>
);
