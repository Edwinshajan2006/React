import { createRoot } from "react-dom/client";

const myElement = ( 
  <table>
    <tbody>
      <tr>
        <th>
          Name 
        </th>
      </tr>
      <tr>
        <td>
          John
        </td>
      </tr>
      <tr>
        <td>
          Raju
        </td>
      </tr>
    </tbody>
  </table>
);

createRoot(document.getElementById('sandy')).render(
<p>Welcome to presentation.... </p>
)
createRoot(document.getElementById('root')).render(
  myElement
);