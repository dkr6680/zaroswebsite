import SplitText from './components/textanimations/SplitText';

function App() {
    return (
        <div className="min-h-screen flex justify-center items-center bg-black text-white p-10">
            <SplitText text="Zaros: Your Future Agency" splitType="chars" />
        </div>
    );
}

export default App;
