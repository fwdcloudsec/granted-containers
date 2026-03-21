import * as React from "react";
import { Popup } from "../component";
import renderer, { act } from "react-test-renderer";

it("component renders", async () => {
    let component: renderer.ReactTestRenderer;
    await act(async () => {
        component = renderer.create(<Popup />);
    });
    expect(component!.toJSON()).toMatchSnapshot();
});
