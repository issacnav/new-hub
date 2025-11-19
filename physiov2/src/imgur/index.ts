'use server';
export type TempImage = {
    deletehash: string;
    url: string;
}

export type GetImgurUrlPrev = {
    success: boolean;
    image: TempImage;
}

export const getImgurUrl = async (prev: GetImgurUrlPrev, formData: FormData) => {
    try {

        const requestOptions = {
            method: "POST",
            headers: {
                Authorization: `Client-ID ${process.env.IMGUR_CLIENT_ID}`,
            },
            body: formData,
        };

        let imageURL = await fetch("https://api.imgur.com/3/image", requestOptions);

        const imageJSON = await imageURL.json();

        if (imageJSON?.success) {
            return {
                success: true,
                image: {
                    deletehash: imageJSON.data.deletehash as string,
                    url: imageJSON.data.link as string
                }
            };
        } else {
            return {
                success: false,
                image: {
                    deletehash: "Error uploading image",
                    url: "Error uploading image"
                },
            };
        }
    } catch (e) {
        return {
            success: false,
            image: {
                deletehash: "Error uploading image",
                url: "Error uploading image" + e,
            }
        }
    }
};

export const deleteImgurImage = async (deleteHash: string) => {
    try {

        const requestOptions = {
            method: "DELETE",
            headers: {
                Authorization: `Client-ID ${process.env.IMGUR_CLIENT_ID}`,
            }
        };

        let imageURL = await fetch(`https://api.imgur.com/3/image/${deleteHash}`, requestOptions);

        const imageJSON = await imageURL.json();

        if (imageJSON?.success) {
            return true;
        } else {
            return false
        }
    } catch (e) {
        console.error(e)
        return false
    }
};
