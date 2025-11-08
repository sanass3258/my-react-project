const AlertBox = ({type, message}) => {
    const styles = {
        success: {
            backgroundColor: "Green",
            color: "White",
            border: "1px solid Black",
            padding: "10px 20px",
            borderRadius: "4px",
            marginBottom: "10px",
        },
        error: {
            backgroundColor: "Red",
            color: "White",
            border: "1px solid Black",
            padding: "10px 20px",
            borderRadius: "4px",
            marginBottom: "10px",
        },
        warning: {
            backgroundColor: "Yellow",
            color: "Black",
            border: "1px solid Black",
            padding: "10px 20px",
            borderRadius: "4px",
            marginBottom: "10px",
        }
    };

    return (
        <div style={styles[type] || styles.warning}>
            {message}
        </div>
    );
};

export default AlertBox;

/* Create an AlertBox component that takes a prop called type, which can be one of:
"success"
"error"
"warning"
 
Based on the type value, apply different colors and borders.
Create a new file: /src/components/AlertBox/AlertBox.jsx
The component should:
Use a styles object inside the same file (no external CSS).
Accept a type prop ("success", "error", "warning")
Apply different styles based on the type. */